module.exports = function(grunt) {
    // Configuração do projeto
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),
        
        // Tarefa de compilação LESS
        less: {
            development: {
                files: {
                    'dist/styles.css': 'src/styles/main.less'
                }
            },
            production: {
                options: {
                    compress: true,
                    yuicompress: true,
                    optimization: 2
                },
                files: {
                    'dist/styles.min.css': 'src/styles/main.less'
                }
            }
        },
        
        // Tarefa de concatenação
        concat: {
            dist: {
                src: ['src/**/*.js'],
                dest: 'dist/bundle.js'
            }
        },
        
        // Tarefa de minificação
        uglify: {
            options: {
                banner: '/*! <%= pkg.name %> <%= grunt.template.today("yyyy-mm-dd") %> */\n'
            },
            dist: {
                files: {
                    'dist/bundle.min.js': ['<%= concat.dist.dest %>']
                }
            }
        },
        
        // Tarefa de validação de código
        jshint: {
            files: ['Gruntfile.js', 'src/**/*.js'],
            options: {
                globals: {
                    jQuery: true,
                    console: true,
                    module: true
                }
            }
        },
        
        // Tarefa de observação de mudanças
        watch: {
            files: ['<%= jshint.files %>'],
            tasks: ['jshint']
        }
    });

    // Carregar plugins do Grunt
    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-concat');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-jshint');
    grunt.loadNpmTasks('grunt-contrib-watch');

    // Tarefas padrão
    grunt.registerTask('default', ['less', 'jshint', 'concat', 'uglify']);
    grunt.registerTask('test', ['jshint']);
    grunt.registerTask('compile-less', ['less']);
};
